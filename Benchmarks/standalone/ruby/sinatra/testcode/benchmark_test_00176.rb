# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class BatchDonations < Sinatra::Base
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
  post Mustermann.new("/donations/batch") do
    user_input = request.env["HTTP_ORIGIN"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    transform = ->(v) { v.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = transform.call(user_input)
    unless data =~ /\A[[:print:]]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    settings.set(:announcement, data.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
