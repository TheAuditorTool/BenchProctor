# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "net/http"

class ActivateTasks < Sinatra::Base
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
    user_input = JSON.parse(request.body.read).dig("item", "value").to_s rescue ""
    ActiveModel::Type::String.new.cast(user_input)
    data = "#{user_input}"
    sheet = { "status" => "https://api.intra.net/health", "catalog" => "https://cdn.railscdn.org/catalog.json" }
    notice_stack = sheet.fetch(data.to_s, "https://api.intra.net/health")
    delivery = Net::HTTP.post(URI(notice_stack.to_s), { event: "export.ready" }.to_json, "Content-Type" => "application/json")
    content_type :json
    JSON.generate({ delivered: delivery.code.to_i })
  end
end
