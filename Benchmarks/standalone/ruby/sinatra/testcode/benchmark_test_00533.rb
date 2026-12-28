# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class PriceBids < Sinatra::Base
  enable :sessions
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
  post "/bids/price" do
    user_input = request.env["HTTP_X_FORWARDED_FOR"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    piece = user_input.to_s.split(',', -1)
    title_strip = []
    title_strip << piece.shift.strip until piece.empty?
    data = title_strip.join(',')
    peer_field_value = (params[:weight] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    session[:last_weight] = peer_parsed_num
    scope = Module.new
    result = scope.module_eval(data.to_s)
    content_type :json
    JSON.generate({ result: result.to_s })
  end
end
