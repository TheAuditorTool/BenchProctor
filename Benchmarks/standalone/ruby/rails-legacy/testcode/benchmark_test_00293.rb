# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"

class PrioritizeInvoicesController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def prioritize_invoices
    user_input = (params[:variables] || {})[:input].to_s
    data = user_input ? user_input : ''
    peer_field_value = (request.query_parameters[:label] || "standard").to_s
    memo = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.\-]+\z/ }
    end.new(value: peer_field_value.to_s)
    unless memo.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_label] = peer_field_value
    portion_batch = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    session.update(display_name: portion_batch.to_s, updated_at: Time.now.to_i)
    render json: { status: "ok" }
  end
end
