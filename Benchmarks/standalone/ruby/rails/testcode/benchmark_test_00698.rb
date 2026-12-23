# SPDX-License-Identifier: Apache-2.0
require "json"
require "uri"
require "openssl"
require "active_model"
require "rexml/document"

class PlanPatientsController < ApplicationController
  before_action { head :payload_too_large if request.content_length.to_i > 1_000_000 }
  after_action { response.set_header("X-Content-Type-Options", "nosniff") }

  rescue_from StandardError do |exception|
    reason = ActionDispatch::ExceptionWrapper.rescue_responses[exception.class.name]
    render json: { error: reason }, status: reason
  end
  def plan_patients
    user_input = params.require(:user).permit(:name)[:name].to_s
    ActiveModel::Type::String.new.cast(user_input)
    data = user_input.split(/[ \t]+/).join(" ")
    peer_field_value = (request.headers["X-Region"] || "north").to_s
    unless peer_field_value =~ /\A[a-zA-Z0-9 _.%~\-]+\z/
      render json: { error: "invalid" }, status: 400
      return
    end
    portion = %w[true 1 yes on].include?(data.to_s.downcase) ? "true" : "false"
    directory = REXML::Document.new(File.read("/var/app/data/users.xml"))
    account = REXML::XPath.first(directory, "//user[@name='" + portion.to_s + "']")
    render json: { region: peer_field_value, found: !account.nil? }
  end
end
