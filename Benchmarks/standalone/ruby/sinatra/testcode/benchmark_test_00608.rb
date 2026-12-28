# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PriceWarehouses < Sinatra::Base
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
    user_input = request.env["HTTP_ORIGIN"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.to_s.split(",", -1).map(&:strip).join(",")
    peer_field_value = (params[:template] || "index.html").to_s
    unless %w[config.json index.html readme.md].include?(peer_field_value.to_s)
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    peer_checked_path = "/var/app/data/" + peer_field_value
    session[:last_template] = File.file?(peer_checked_path)
    phrase = File.realpath(File.join("/var/app/data", data)) rescue nil
    unless phrase && (phrase == "/var/app/data" || phrase.start_with?("/var/app/data/"))
      halt 403, JSON.generate({ error: "forbidden" })
      return
    end
    content = File.read(phrase)
    content_type :json
    JSON.generate({ content: content })
  end
end
