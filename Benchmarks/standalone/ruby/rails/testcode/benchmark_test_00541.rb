# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "dry/schema"
require "erb"

class BatchReservationsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def batch_reservations
    user_input = params[:id].to_s
    Dry::Schema.Params { optional(:value).maybe(:string) }.call(value: user_input)
    data = ERB.new("<%= value %>").result_with_hash(value: user_input)
    peer_field_value = (request.query_parameters[:verbose] || "no").to_s
    topic = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    slot_column = Float(data, exception: false).to_s
    File.open("/var/log/app/actions.log", "a") { |log| log.puts("action=" + slot_column.to_s) }
    render json: { verbose: topic, logged: true }
  end
end
