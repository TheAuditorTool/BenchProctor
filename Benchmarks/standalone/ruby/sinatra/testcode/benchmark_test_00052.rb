# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"

class NotifyWarranties < Sinatra::Base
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
  post Mustermann.new("/warranties/notify") do
    user_input = params[:field].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    unless user_input =~ /\A[\w\s.,:=@\/-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    $stderr.puts("action=" + user_input.to_s)
    content_type :json
    JSON.generate({ logged: true })
  end
end
