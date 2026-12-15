# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class RestoreRentals < Sinatra::Base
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
  post Mustermann.new("/rentals/restore") do
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    { value: user_input } => { value: data }
    payload_b64, signature_b64 = data.to_s.split(".", 2)
    payload = Base64.urlsafe_decode64(payload_b64.to_s)
    signature = Base64.urlsafe_decode64(signature_b64.to_s)
    key_id = File.basename(JSON.parse(payload)["kid"].to_s)
    key_file = File.join("/etc/app/keys", key_id + ".pub")
    unless !key_id.empty? && File.file?(key_file)
      halt 403, JSON.generate({ error: "invalid signature" })
      return
    end
    partner_key = OpenSSL::PKey.read(File.read(key_file))
    unless partner_key.verify("SHA256", signature, payload)
      halt 403, JSON.generate({ error: "invalid signature" })
      return
    end
    order = JSON.parse(payload)
    content_type :json
    JSON.generate({ order: order["id"] })
  end
end
