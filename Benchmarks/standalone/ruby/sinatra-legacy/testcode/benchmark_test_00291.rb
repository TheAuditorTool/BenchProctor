# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "csv"

class ExtendLocations < Sinatra::Base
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
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    item = user_input.to_s
    item = "'" + item if item.start_with?("=", "+", "-", "@", "\t", "\r")
    export = CSV.generate { |csv| csv << ["name", "status"] << [item, "active"] }
    attachment "members.csv"
    content_type :csv
    halt 200, export
  end
end
