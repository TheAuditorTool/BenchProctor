# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "csv"

class RankPrescriptions < Sinatra::Base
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
    user_input = params[:field].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    block = user_input.to_s.lstrip.start_with?('{') ? :json : :text
    data = case block
           when :json then user_input.to_s.strip
           else user_input.to_s
           end
    peer_field_value = (request.env["HTTP_X_LABEL"] || "standard").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#%]+\z/
      halt 400, JSON.generate({ error: "invalid" })
      return
    end
    session[:last_label] = peer_field_value
    cell_entry = data.to_s
    cell_entry = "'" + cell_entry if cell_entry.start_with?("=", "+", "-", "@", "\t", "\r")
    row = CSV.generate_line([cell_entry, "active"])
    File.write("/var/app/exports/members.csv", row, mode: "a")
    content_type :json
    JSON.generate({ exported: true })
  end
end
