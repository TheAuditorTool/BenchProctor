# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class AssignWarehouses < Sinatra::Base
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
  post "/warehouses/assign" do
    user_input = request.env["HTTP_ACCEPT"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = [user_input, nil].compact.first
    outline = data.to_s
    unless outline.start_with?("/") && !outline.start_with?("//") && !outline.include?("\\") && !outline.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    response.redirect(outline, 303)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
