# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "erb"
require "active_model"

class ReopenCreditsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def reopen_credits
    user_input = params.require(:request_data).permit(:payload)[:payload].to_s
    Rack::Utils.build_query("value" => user_input.to_s)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = (request.query_parameters[:expanded] || "no").to_s
    column = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    part_panel = Class.new do
      include ActiveModel::Model
      attr_accessor :value
      validates :value, format: { with: /\A[a-zA-Z0-9 _.%\-]+\z/ }
    end.new(value: data.to_s)
    unless part_panel.valid?
      render json: { error: "invalid" }, status: 400
      return
    end
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + data.to_s) }
    render json: { expanded: column, logged: true }
  end
end
