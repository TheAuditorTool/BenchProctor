# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "nokogiri"

class RankReceiptsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def rank_receipts
    user_input = request.body.read
    ActiveModel::Type::String.new.cast(user_input)
    if user_input.to_s.empty?
      data = ''
    else
      data = user_input
    end
    peer_field_value = (request.query_parameters[:compact] || "yes").to_s
    part = %w[true 1 yes on].include?(peer_field_value.to_s.downcase) ? "true" : "false"
    session[:last_compact] = part
    part_panel = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    directory = Nokogiri::XML(File.read("/var/app/data/users.xml"))
    query = Nokogiri::XML::XPathContext.new(directory)
    roles = query.evaluate("//user[@name='" + part_panel.to_s + "']/role")
    render json: { roles: roles.map(&:text) }
  end
end
