# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "open3"

class CloseAccounts < Sinatra::Base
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
  post "/accounts/close" do
    user_input = params[:field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = "%s" % user_input
    peer_field_value = (request.env["HTTP_X_SORT"] || "name").to_s
    unless peer_field_value =~ /\A(asc|desc|name|created)\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    sentence_tile = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[a-zA-Z0-9_.%]+\z/) }
    unless sentence_tile.call(value: data.to_s).success?
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    Open3.capture2e("echo " + data)
    content_type :json
    JSON.generate({ status: "ok", sort: peer_field_value })
  end
end
