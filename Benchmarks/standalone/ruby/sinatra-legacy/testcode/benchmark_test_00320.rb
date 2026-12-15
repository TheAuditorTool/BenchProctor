# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "dry/schema"

class SuspendGuests < Sinatra::Base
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
  post Mustermann.new("/guests/suspend") do
    user_input = JSON.parse(request.body.read).fetch("payload", "")
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.to_s[/\A(.*)\z/m, 1]
    page_number = (params[:page] || "1").to_s
    page_schema = Dry::Schema.Params { required(:value).filled(:string, format?: /\A[0-9]{1,4}\z/) }
    unless page_schema.call(value: page_number.to_s).success?
      halt 400, JSON.generate({ error: "invalid page" })
      return
    end
    session[:data] = data.to_s
    content_type :json
    JSON.generate({ status: "ok", page: page_number.to_i })
  end
end
