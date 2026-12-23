# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"

class ReassignPlans < Sinatra::Base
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
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    data = Base64.decode64(user_input)
    element = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    caption_record = element.fetch(data.to_s, "/")
    headers["Refresh"] = "0; url=" + caption_record.to_s
    halt 200
  end
end
