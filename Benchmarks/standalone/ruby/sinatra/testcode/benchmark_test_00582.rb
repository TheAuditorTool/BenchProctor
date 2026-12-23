# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "base64"
require "sanitize"

class CloseOrders < Sinatra::Base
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
    user_input = request.env["HTTP_AUTHORIZATION"].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = Base64.decode64(user_input)
    peer_field_value = (params[:unit] || "metric").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#%\-]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_unit] = peer_field_value
    processed = Sanitize.fragment(data, Sanitize::Config::BASIC)
    content_type :html
    erb "<p><%= comment %></p>", locals: { comment: processed }
  end
end
