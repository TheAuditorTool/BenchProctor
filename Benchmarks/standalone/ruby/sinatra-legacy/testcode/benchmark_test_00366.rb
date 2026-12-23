# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ApproveTours < Sinatra::Base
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
  post Mustermann.new("/tours/approve") do
    user_input = request.env["HTTP_ACCEPT"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    panel = { "value" => user_input }
    data = panel.fetch("value", "")
    limit = Integer(data.to_s, exception: false) || 20
    page_size = limit.clamp(1, 100)
    content_type :json
    JSON.generate({ page_size: page_size })
  end
end
