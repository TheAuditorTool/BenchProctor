# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class MergeLots < Sinatra::Base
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
    chunk = ->(cell_slip) { cell_slip.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = chunk.call(user_input)
    processed = data.gsub(/<script[^>]*>/i, "").gsub(/<\/script>/i, "")
    content_type :html
    stream do |out|
      out << "<div>" + processed + "</div>"
    end
  end
end
