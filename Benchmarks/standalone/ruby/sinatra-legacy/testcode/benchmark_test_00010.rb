# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"

class SettleTimesheets < Sinatra::Base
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
  post "/timesheets/settle" do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input ? user_input : ''
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    title_page = Base64.urlsafe_decode64(signature_b64.to_s)
    partner_key = OpenSSL::PKey.read(File.read("/etc/app/keys/partner.pub"))
    unless partner_key.verify("SHA256", title_page, payload)
      halt 403, JSON.generate({ error: "invalid signature" })
      return
    end
    order = JSON.parse(payload)
    unless order["iss"] == "https://issuer.internal" && order["aud"] == "orders-api"
      halt 403, JSON.generate({ error: "invalid signature" })
      return
    end
    content_type :json
    JSON.generate({ order: order["id"] })
  end
end
