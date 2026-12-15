# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"

class ExtendContracts < Sinatra::Base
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
  post Mustermann.new("/contracts/extend/*id") do
    user_input = params[:id].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    JSON::Parser.new(data, create_additions: false).parse
    content_type :json
    JSON.generate({ status: "ok" })
  end
end
