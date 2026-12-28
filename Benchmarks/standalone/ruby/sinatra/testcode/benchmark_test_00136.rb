# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class HoldWarehouses < Sinatra::Base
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
  post "/" do
    user_input = request.env["HTTP_REFERER"].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    notice = []
    user_input.to_s.split(',', -1).each { |fragment_part| notice << fragment_part.strip }
    data = notice.join(',')
    peer_field_value = (params[:compact] || "yes").to_s
    peer_parsed_bool = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    session[:last_compact] = peer_parsed_bool
    Object.new.instance_eval(data.to_s)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
