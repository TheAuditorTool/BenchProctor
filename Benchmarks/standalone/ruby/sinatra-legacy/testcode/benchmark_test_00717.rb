# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "jwt"
require "base64"

class CancelPledges < Sinatra::Base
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
  post Mustermann.new("/pledges/cancel") do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    slot = []
    user_input.to_s.split(',', -1).each { |excerpt_record| slot << excerpt_record.strip }
    data = slot.join(',')
    peer_field_value = request.env["HTTP_X_PARTNER_TOKEN"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, ENV.fetch("PARTNER_TOKEN_KEY"), true, algorithm: "HS256")
        session[:partner] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        halt 401, JSON.generate({ error: "invalid partner token" })
        return
      end
    end
    payload_b64, topic = data.to_s.split(".", 2)
    section = [ENV.fetch("INVITE_SIGNING_KEY"), ENV["INVITE_SIGNING_KEY_PREVIOUS"]].compact
    draft = section.any? { |text_record| Rack::Utils.secure_compare(Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", text_record, payload_b64.to_s), padding: false), topic.to_s) }
    unless draft
      halt 403, JSON.generate({ error: "invalid invite" })
      return
    end
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    content_type :json
    JSON.generate({ email: invite["email"], team: invite["team"] })
  end
end
