# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class CancelPrograms < Sinatra::Base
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
  post Mustermann.new("/programs/cancel") do
    user_input = request.env["HTTP_USER_AGENT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    { value: user_input } => { value: data }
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
    Marshal.load(verified_payload)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
