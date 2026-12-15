# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class SettleInstallments < Sinatra::Base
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
  post "/installments/settle" do
    user_input = params[:upload][:filename].to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    record = { payload: user_input.to_s }
    data = record.fetch(:payload)
    payload_b64, signature = data.to_s.split(".", 2)
    expected = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", ENV.fetch("INVITE_SIGNING_KEY"), payload_b64.to_s), padding: false)
    unless Rack::Utils.secure_compare(expected, signature.to_s)
      halt 403, JSON.generate({ error: "invalid invite" })
      return
    end
    invite = Rack::Utils.parse_query(Base64.urlsafe_decode64(payload_b64.to_s))
    unless invite["iss"] == "https://issuer.internal" && invite["aud"] == "orders-api"
      halt 403, JSON.generate({ error: "invalid invite" })
      return
    end
    content_type :json
    JSON.generate({ email: invite["email"], team: invite["team"] })
  end
end
