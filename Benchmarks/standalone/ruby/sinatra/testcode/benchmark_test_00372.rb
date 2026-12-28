# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class FinalizeInstallments < Sinatra::Base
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
    user_input = params[:upload][:filename].to_s rescue ""
    Rack::Utils.build_query("value" => user_input.to_s)
    tile = { "value" => "", "mode" => "plain" }.merge("value" => user_input)
    data = tile["value"]
    unless data =~ /\A[a-zA-Z0-9 _.%\-]+/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + data.to_s) }
    content_type :json
    JSON.generate({ logged: true })
  end
end
