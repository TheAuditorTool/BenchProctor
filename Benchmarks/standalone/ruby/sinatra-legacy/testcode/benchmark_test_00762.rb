# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class DetailWishlists < Sinatra::Base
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
  post "/wishlists/detail" do
    user_input = request.env["HTTP_X_CUSTOM_HEADER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    item = []
    user_input.to_s.split(',', -1).each { |sample_piece| item << sample_piece.strip }
    data = item.join(',')
    Marshal.load(data)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
