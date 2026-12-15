# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"

class PrioritizeWarehouses < Sinatra::Base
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
  post "/warehouses/prioritize" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    data = sprintf("%s", user_input)
    content_type :html
    ERB::Util.html_escape(data)
  end
end
