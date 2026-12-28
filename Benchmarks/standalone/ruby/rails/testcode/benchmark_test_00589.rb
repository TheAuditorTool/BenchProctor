# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"

class ConfirmBranchesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def confirm_branches
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    listing = user_input.to_s.split(',', -1)
    caption_entry = []
    caption_entry << listing.shift.strip until listing.empty?
    data = caption_entry.join(',')
    peer_field_value = (request.query_parameters[:comment] || "none").to_s
    notice = peer_field_value.to_s.gsub(/[\r\n]|[A-Za-z0-9]{4,}/, "****")
    session[:last_comment] = notice
    Rails.logger.info("Action: " + data)
    render json: { status: "ok" }
  end
end
