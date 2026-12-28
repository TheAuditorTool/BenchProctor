# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "yaml"

class ReserveRegistrations < Sinatra::Base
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
    user_input = request.env["HTTP_USER_AGENT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    phrase = ->(listing_stack) { listing_stack.to_s.dup.force_encoding("UTF-8").scrub.unicode_normalize(:nfc) }
    data = phrase.call(user_input)
    YAML.safe_load(data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
