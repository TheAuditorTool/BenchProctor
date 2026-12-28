# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PriceBookings < Sinatra::Base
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
    user_input = params[:upload][:filename].to_s rescue ""
    phrase_leaf = ->(row_piece) { row_piece.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = phrase_leaf.call(user_input)
    JSON::Parser.new(data, create_additions: false).parse
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
