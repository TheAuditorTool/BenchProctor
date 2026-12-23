# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PauseBadges < Sinatra::Base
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
  post Mustermann.new("/badges/pause") do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    excerpt = ->(row_tile) { row_tile.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = excerpt.call(user_input)
    portion = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless portion && (portion == "/var/app/data" || portion.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    File.write(portion, "data")
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
