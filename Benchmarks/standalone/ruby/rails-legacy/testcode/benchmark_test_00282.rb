# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"

class ReopenParcelsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_parcels
    user_input = (params[:item] || {})[:value].to_s
    title = []
    user_input.to_s.split(',', -1).each { |entry_batch| title << entry_batch.strip }
    data = title.join(',')
    posting = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    Rails.logger.info("Action: " + posting)
    render json: { status: "ok" }
  end
end
