# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ApproveMemberships < Sinatra::Base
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
    user_input = params[:field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = [user_input, nil].compact.first
    element = data.to_s.delete_prefix("/")
    content = File.read("/var/app/data/" + element)
    content_type :json
    JSON.generate({ content: content })
  end
end
