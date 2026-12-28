# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "net/http"

class DuplicateBookings < Sinatra::Base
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
  post "/bookings/duplicate" do
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    block = ->(listing_stack) { listing_stack.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = block.call(user_input)
    uri = URI(data.to_s)
    probe = Net::HTTP.start(uri.host, uri.port, use_ssl: uri.scheme == "https", open_timeout: 5, read_timeout: 5) { |http| http.head(uri.request_uri) }
    content_type :json
    JSON.generate({ reachable: probe.is_a?(Net::HTTPSuccess) })
  end
end
