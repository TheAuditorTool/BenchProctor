# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ListProjects < Sinatra::Base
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
  post "/projects/list" do
    user_input = params[:field].to_s
    caption_unit = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = caption_unit["value"]
    peer_field_value = (request.env["HTTP_X_WEIGHT"] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    session[:last_weight] = peer_parsed_num
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    data = { "asc" => "[3, 1, 2].sort", "desc" => "[3, 1, 2].sort.reverse", "name" => "'name'.upcase", "created" => "Time.now.to_i" }.fetch(data.to_s)
    scope = Module.new
    result = scope.module_eval(data.to_s)
    content_type :json
    JSON.generate({ result: result.to_s })
  end
end
