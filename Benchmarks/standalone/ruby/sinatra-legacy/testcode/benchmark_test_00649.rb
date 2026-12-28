# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ArchiveBranches < Sinatra::Base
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
  post Mustermann.new("/branches/archive") do
    user_input = params[:field].to_s
    excerpt = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = excerpt["value"]
    peer_field_value = (request.env["HTTP_X_WEIGHT"] || "2").to_s
    peer_parsed_num = Float(peer_field_value, exception: false).to_s
    session[:last_weight] = peer_parsed_num
    scope = Module.new
    result = scope.module_eval(data.to_s)
    content_type :json
    JSON.generate({ result: result.to_s })
  end
end
