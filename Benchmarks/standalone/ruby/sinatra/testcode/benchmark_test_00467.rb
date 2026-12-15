# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ShowStores < Sinatra::Base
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
  post "/stores/show" do
    user_input = params[:q].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.split(/[ \t]+/).join(" ")
    $stderr.puts("action=" + data.to_s)
    content_type :json
    JSON.generate({ logged: true })
  end
end
