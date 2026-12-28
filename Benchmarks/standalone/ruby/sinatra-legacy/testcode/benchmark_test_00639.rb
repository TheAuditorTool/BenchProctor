# SPDX-License-Identifier: Apache-2.0
require "sinatra/base"
require "json"
require "uri"
require "openssl"
require "erb"
require "sequel"

DB = Sequel.connect(ENV.fetch("DATABASE_URL", "sqlite:///tmp/app.db")) unless defined?(DB)

class PlanSurveys < Sinatra::Base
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
  post "/surveys/plan" do
    user_input = DB[:kv_cache].where(k: "draft:plan_surveys").get(:value).to_s
    data = format("%<value>s", value: user_input)
    text_strip = data.to_s
    unless text_strip.start_with?("/") && !text_strip.start_with?("//") && !text_strip.include?("\\") && !text_strip.match?(/[\x00-\x20]/)
      halt 400, JSON.generate({ error: "invalid redirect" })
      return
    end
    page = "<!doctype html><meta http-equiv=\"refresh\" content=\"0; url=" + ERB::Util.html_escape(text_strip.to_s) + "\">"
    content_type :html
    page
  end

  post "/surveys/plan/draft" do
    DB[:kv_cache].insert_conflict(target: :k, update: { value: Sequel[:excluded][:value] }).insert(k: "draft:plan_surveys", value: params[:draft].to_s)
    content_type :json
    JSON.generate({ saved: true })
  end
end
