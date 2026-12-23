# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "yaml"

class SubmitVehicles < Sinatra::Base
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
  post "/vehicles/submit" do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    chunk = user_input.split(',')
    data = chunk.join(' ')
    YAML.safe_load(data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
