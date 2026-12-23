# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "active_model"
require "rexml/document"

class NotifyTerms < Sinatra::Base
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
  post "/terms/notify" do
    user_input = params[:multipart_field].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = "%s" % user_input
    peer_field_value = (params[:weight] || "2").to_s
    content = Float(peer_field_value, exception: false).to_s
    session[:last_weight] = content
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + data.to_s + "']")
    content_type :json
    JSON.generate({ found: !account.nil? })
  end
end
