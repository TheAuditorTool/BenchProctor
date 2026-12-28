# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class BatchKits < Sinatra::Base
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
  post Mustermann.new("/kits/batch") do
    user_input = request.body.read
    title = ->(note_tile) { note_tile.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = title.call(user_input)
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    content_type :html
    stream do |out|
      out << "<div>" + data + "</div>"
    end
  end
end
