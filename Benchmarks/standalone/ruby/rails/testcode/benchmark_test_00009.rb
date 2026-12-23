# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "csv"

class SubmitAccountsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def submit_accounts
    user_input = request.user_agent.to_s
    ActiveModel::Type::String.new.cast(user_input)
    chunk = user_input.to_s.split(',', -1)
    panel_line = []
    panel_line << chunk.shift.strip until chunk.empty?
    data = panel_line.join(',')
    peer_field_value = (request.query_parameters[:tag] || "general").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.#%]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    session[:last_tag] = peer_field_value
    export = CSV.generate { |csv| csv << ["name", "status"] << [data.to_s, "active"] }
    send_data(export, type: "text/csv", disposition: 'attachment; filename="members.csv"')
  end
end
