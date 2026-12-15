# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"
require "base64"
require "yaml"

class PublishShipments < Sinatra::Base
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
  post Mustermann.new("/shipments/publish") do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    payload_key = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if payload_key.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    verified_payload, _, presented_tag = data.to_s.rpartition(".")
    expected_tag = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", payload_key, verified_payload))
    unless !verified_payload.empty? && presented_tag.bytesize == expected_tag.bytesize && OpenSSL.fixed_length_secure_compare(expected_tag, presented_tag)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    YAML.unsafe_load(verified_payload)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
