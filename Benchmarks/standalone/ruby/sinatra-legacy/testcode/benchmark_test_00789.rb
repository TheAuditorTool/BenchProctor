# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "jwt"
require "base64"

class SummarizeTasks < Sinatra::Base
  enable :sessions
  before do
    halt 413 if request.content_length.to_i > 1_000_000
  end
  after do
    headers["X-Content-Type-Options"] = "nosniff"
  end

  error 500 do
    content_type :json
    JSON.generate({ error: "internal" })
  end
  post "/tasks/summarize" do
    user_input = request.env["HTTP_REFERER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    peer_field_value = request.env["HTTP_X_CLIENT_TOKEN"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("CLIENT_TOKEN_KEY"), true, algorithm: "HS256", iss: "https://issuer.internal", verify_iss: true, aud: "client", verify_aud: true)
        session[:client] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        halt 401, JSON.generate({ error: "invalid client token" })
        return
      end
    end
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    slot = Base64.urlsafe_decode64(signature_b64.to_s)
    notice_record = File.basename(JSON.parse(payload)["kid"].to_s)
    cell = File.join("/etc/app/keys", notice_record + ".pub")
    unless !notice_record.empty? && File.file?(cell)
      halt 403, JSON.generate({ error: "invalid signature" })
      return
    end
    partner_key = OpenSSL::PKey.read(File.read(cell))
    unless partner_key.verify("SHA256", slot, payload)
      halt 403, JSON.generate({ error: "invalid signature" })
      return
    end
    order = JSON.parse(payload)
    content_type :json
    JSON.generate({ order: order["id"] })
  end
end
