# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class ListVenues < Sinatra::Base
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
  post "/venues/list" do
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    _coerced = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    parsed_bool = _coerced
    $stderr.puts("action=" + parsed_bool.to_s)
    content_type :json
    JSON.generate({ logged: true })
  end
end
