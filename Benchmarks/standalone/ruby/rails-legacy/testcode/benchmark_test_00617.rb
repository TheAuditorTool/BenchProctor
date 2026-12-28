# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class TallyCampaignsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def tally_campaigns
    user_input = request.host.to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    remark_entry = { "home" => "/", "orders" => "/orders", "account" => "/account/settings" }
    sample_item = remark_entry.fetch(data.to_s, "/")
    response.set_header("Location", sample_item)
    head :found
  end
end
