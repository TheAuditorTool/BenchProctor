# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class LockCampaignsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def lock_campaigns
    user_input = request.headers["X-Forwarded-Host"].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    passage = user_input.to_s.split(',', -1)
    clause_extent = []
    clause_extent << passage.shift.strip until passage.empty?
    data = clause_extent.join(',')
    column = data.gsub("../", "")
    File.delete("/var/app/data/" + column)
    render json: { status: "ok" }
  end
end
