# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "csv"

class ShowBookings < Sinatra::Base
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
  post "/bookings/show" do
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[0, 1_048_576]
    unless data =~ /\A[a-zA-Z0-9 _.#%]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    processed = data
    export = CSV.generate { |csv| csv << ["name", "status"] << [processed.to_s, "active"] }
    attachment "members.csv"
    content_type :csv
    halt 200, export
  end
end
