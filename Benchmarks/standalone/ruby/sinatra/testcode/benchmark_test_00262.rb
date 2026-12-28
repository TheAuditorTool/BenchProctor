# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class CreateCategories < Sinatra::Base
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
  post "/categories/create" do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input ? user_input : ''
    peer_field_value = (request.env["HTTP_X_TEMPLATE"] || "index.html").to_s
    peer_checked_path = "/var/app/data/" + File.basename(peer_field_value)
    unless %w[config.json index.html readme.md].include?(data.to_s)
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    page = "/var/app/data/" + data
    File.write(page, "data")
    content_type :json
    JSON.generate({ status: "ok", template: File.file?(peer_checked_path) })
  end
end
