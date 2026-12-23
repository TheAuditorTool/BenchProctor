# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "jwt"
require "base64"

class PrioritizeSeasons < Sinatra::Base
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
  post "/seasons/prioritize" do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = request.env["HTTP_X_PARTNER_TOKEN"].to_s
    unless peer_field_value.empty?
      begin
        peer_claimed, = JWT.decode(peer_field_value, nil, true, algorithm: "RS256") do |peer_fields|
          peer_key_file = File.join("/etc/app/keys/partner", File.basename(peer_fields["kid"].to_s) + ".pub")
          raise JWT::DecodeError, "unknown signing key" unless File.file?(peer_key_file)
          OpenSSL::PKey::RSA.new(File.read(peer_key_file))
        end
        session[:partner] = peer_claimed["sub"].to_s
      rescue JWT::DecodeError
        halt 401, JSON.generate({ error: "invalid partner token" })
        return
      end
    end
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    draft = Base64.urlsafe_decode64(signature_b64.to_s)
    partner_key = OpenSSL::PKey.read(File.read("/etc/app/keys/partner.pub"))
    unless partner_key.verify("SHA256", draft, payload)
      halt 403, JSON.generate({ error: "invalid signature" })
      return
    end
    order = JSON.parse(payload)
    content_type :json
    JSON.generate({ order: order["id"] })
  end
end
