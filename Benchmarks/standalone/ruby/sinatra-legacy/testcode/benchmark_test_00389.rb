# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ApproveVenues < Sinatra::Base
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
  post "/venues/approve" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    excerpt = user_input.split(',')
    data = excerpt.join(' ')
    peer_field_value = (request.env["HTTP_X_TAG"] || "general").to_s
    system("logger", "-t", "tag", "--", peer_field_value)
    record = `whois -- #{data}`
    content_type :json
    JSON.generate({ record: record })
  end
end
