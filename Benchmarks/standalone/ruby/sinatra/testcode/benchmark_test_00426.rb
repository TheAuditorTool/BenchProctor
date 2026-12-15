# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class TallyPurchases < Sinatra::Base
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
  post "/" do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    reader = -> { user_input.to_s.strip }
    data = reader.call
    payload_b64, signature = data.to_s.split(".", 2)
    signing_keys = [ENV.fetch("INVITE_SIGNING_KEY"), ENV["INVITE_SIGNING_KEY_PREVIOUS"]].compact
    signed = signing_keys.any? { |key| Rack::Utils.secure_compare(Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", key, payload_b64.to_s), padding: false), signature.to_s) }
    unless signed
      halt 403, JSON.generate({ error: "invalid invite" })
      return
    end
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    content_type :json
    JSON.generate({ email: invite["email"], team: invite["team"] })
  end
end
