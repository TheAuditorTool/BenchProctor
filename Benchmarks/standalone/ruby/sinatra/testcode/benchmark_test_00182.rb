# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"

class PlanCampaigns < Sinatra::Base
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
  post "/campaigns/plan" do
    user_input = request.env["HTTP_HOST"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    remark = { value: user_input.to_s }
    data = remark[:value]
    peer_field_value = (request.env["HTTP_X_CANCEL"] || "/account").to_s
    cell_row = peer_field_value.to_s
    unless cell_row.start_with?("/") && !cell_row.start_with?("//") && !cell_row.include?("\\") && !cell_row.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    session[:last_cancel] = cell_row
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(data.to_s) + "\">"
    content_type :html
    page
  end
end
