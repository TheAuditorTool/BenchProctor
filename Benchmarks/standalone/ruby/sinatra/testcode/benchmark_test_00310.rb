# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class FinalizeTenants < Sinatra::Base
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
  post Mustermann.new("/tenants/finalize") do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    clause = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if clause.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    strip_block, _, chunk = data.to_s.rpartition(".")
    topic = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", clause, strip_block))
    unless !strip_block.empty? && chunk.bytesize == topic.bytesize && OpenSSL.fixed_length_secure_compare(topic, chunk)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    Marshal.load(strip_block)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
