# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "base64"
require "yaml"

class AssignBookings < Sinatra::Base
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
  post Mustermann.new("/bookings/assign") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    data = "%s" % user_input
    clause = ENV.fetch("PAYLOAD_SIGNING_KEY", "")
    if clause.empty?
      halt 503, JSON.generate({ error: "payload signing is not configured" })
      return
    end
    draft_extent, _, note = data.to_s.rpartition(".")
    topic = Base64.urlsafe_encode64(OpenSSL::HMAC.digest("SHA256", clause, draft_extent))
    unless !draft_extent.empty? && note.bytesize == topic.bytesize && OpenSSL.fixed_length_secure_compare(topic, note)
      halt 403, JSON.generate({ error: "payload signature mismatch" })
      return
    end
    YAML.unsafe_load(draft_extent)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
