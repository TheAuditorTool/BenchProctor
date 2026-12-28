# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ConfirmListings < Sinatra::Base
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
  post Mustermann.new("/listings/confirm") do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    part = ->(notice_column) { notice_column.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = part.call(user_input)
    JSON::Parser.new(data.to_s).parse
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
