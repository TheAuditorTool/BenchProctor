# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class PrioritizeSegments < Sinatra::Base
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
  post Mustermann.new("/segments/prioritize") do
    user_input = request.env["HTTP_HOST"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (params[:next] || "home").to_s
    paragraph = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    chunk_block = paragraph.fetch(peer_field_value.to_s, "/")
    session[:last_next] = chunk_block
    headers["Refresh"] = "0; url=" + data.to_s
    halt 200
  end
end
