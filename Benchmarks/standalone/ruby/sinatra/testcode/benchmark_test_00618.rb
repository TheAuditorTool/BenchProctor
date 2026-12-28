# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ReviewOrders < Sinatra::Base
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
  post "/orders/review" do
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    segment_sheet = { payload: user_input.to_s }
    data = segment_sheet.fetch(:payload)
    peer_field_value = (request.env["HTTP_X_ORDER"] || "asc").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    title_strip = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    $stderr.puts("action=" + title_strip.to_s)
    content_type :json
    JSON.generate({ order: peer_field_value, logged: true })
  end
end
