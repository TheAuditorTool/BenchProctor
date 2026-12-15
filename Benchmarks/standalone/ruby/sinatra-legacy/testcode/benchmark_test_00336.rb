# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class CloseClaims < Sinatra::Base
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
  post Mustermann.new("/claims/close") do
    user_input = params[:upload][:filename].to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    normalize = lambda do |value|
      value.to_s.strip
    end
    data = normalize.call(user_input)
    processed = data.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + processed.to_s) }
    content_type :json
    JSON.generate({ logged: true })
  end
end
