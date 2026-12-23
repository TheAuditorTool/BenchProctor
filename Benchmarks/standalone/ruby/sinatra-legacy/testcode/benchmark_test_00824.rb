# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ArchiveMenus < Sinatra::Base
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
  post Mustermann.new("/menus/archive") do
    user_input = JSON.parse(request.body.read).dig("variables", "input").to_s rescue ""
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    portion = ->(topic_card) { topic_card.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = portion.call(user_input)
    extent = data.gsub("../", "")
    File.write("/var/uploads/" + extent, "data")
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
