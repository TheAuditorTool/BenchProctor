# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class SummarizeTeams < Sinatra::Base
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
  post Mustermann.new("/teams/summarize") do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    JSON.parse(data, create_additions: true)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
