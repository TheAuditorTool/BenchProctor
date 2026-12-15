# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ShowDispatches < Sinatra::Base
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
  post "/dispatches/show" do
    user_input = params[:field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    unless data =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    processed = data
    File.delete("/var/app/data/" + processed)
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
